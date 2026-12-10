import os
import chromadb

CHROMA_DB_PATH = os.getenv("CHROMA_DB_PATH", "./chroma_db")

client = chromadb.PersistentClient(path=CHROMA_DB_PATH)
collection = client.get_or_create_collection(
    name="heynito_documents"
)

# user ki files stored with user id --- so other user cant access other user's pdfs 
def store_chunks(chunks, embeddings, filename: str, user_id: str):
    # Sirf isi user ki same filename wali purani entries delete hongi
    collection.delete(
        where={
            "$and": [
                {"user_id": user_id},
                {"filename": filename}
            ]
        }
    )

    collection.add(
        ids=[
            f"{user_id}_{filename}_{i}"
            for i in range(len(chunks))
        ],
        documents=[chunk["text"] for chunk in chunks],
        embeddings=embeddings.tolist(),
        metadatas=[
            {
                "user_id": user_id,
                "filename": filename,
                "chunk_index": i,
                "page": chunk["page"]
            }
            for i, chunk in enumerate(chunks)
        ]
    )


def search_chunks( query_embedding, user_id: str, n_results: int = 3, filename: str | None = None ):
    # Search sirf logged-in user ke documents mein hogi
    filters = {"user_id": user_id}

    if filename:
        filters = {
            "$and": [
                {"user_id": user_id},
                {"filename": filename}
            ]
        }

    total = len(
        collection.get(
            where=filters,
            include=[]
        )["ids"]
    )

    if total == 0:
        return []

    results = collection.query(
        query_embeddings=[query_embedding.tolist()],
        n_results=min(n_results, total),
        where=filters,
        include=["documents", "metadatas"]
    )

    return [
        {
            "text": doc,
            "user_id": metadata["user_id"],
            "filename": metadata["filename"],
            "chunk_index": metadata["chunk_index"],
            "page": metadata["page"]
        }
        for doc, metadata in zip(
            results["documents"][0],
            results["metadatas"][0]
        )
    ]


def delete_user_document(filename: str, user_id: str) -> int:
    """ChromaDB se specific user ki file ke saare chunks delete karta hai"""
    filters = {
        "$and": [
            {"user_id": user_id},
            {"filename": filename}
        ]
    }
    existing = collection.get(where=filters)
    ids_to_delete = existing.get("ids", [])
    if ids_to_delete:
        collection.delete(ids=ids_to_delete)
    return len(ids_to_delete)


def list_user_documents(user_id: str) -> list[dict]:
    """User ke ChromaDB me uploaded documents aur unke chunk/page count return karta hai"""
    data = collection.get(where={"user_id": user_id}, include=["metadatas"])
    metadatas = data.get("metadatas", [])

    docs = {}
    for meta in metadatas:
        fn = meta.get("filename")
        if fn not in docs:
            docs[fn] = {
                "filename": fn,
                "chunks_count": 0,
                "pages": set()
            }
        docs[fn]["chunks_count"] += 1
        if "page" in meta:
            docs[fn]["pages"].add(meta["page"])

    return [
        {
            "filename": info["filename"],
            "chunks_count": info["chunks_count"],
            "pages_count": len(info["pages"])
        }
        for info in docs.values()
    ]
