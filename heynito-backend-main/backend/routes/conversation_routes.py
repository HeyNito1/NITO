from pydantic import BaseModel, Field, field_validator
import uuid
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy import select
from backend.auth import get_current_user

# for exporting chat in .txt , .json , .pdf
import io
import json
from fastapi.responses import StreamingResponse
from typing import Literal
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

router = APIRouter()


# User ki saari conversations fetch karna
@router.get("/conversations")
def get_conversations(user_id: str = Depends(get_current_user)):
    with SessionLocal() as session:
        conversations = session.scalars(
            select(Conversation)
            .where(Conversation.user_id == user_id)
            .order_by(Conversation.created_at.desc())
        ).all()

        return [
            {
                "conversation_id": conversation.id,
                "title": conversation.title or "New Chat",
                "created_at": conversation.created_at
            }
            for conversation in conversations
        ]

# Ek conversation ke saare messages fetch karna
#Ab backend check karega ki conversation logged-in user ki hi hai. Doosre user ki conversation access nahi hogi.
@router.get("/conversations/{conversation_id}/messages")
def get_messages( conversation_id: str, user_id: str = Depends(get_current_user) ):
    with SessionLocal() as session:
        conversation = session.get(Conversation, conversation_id)

        if conversation is None or conversation.user_id != user_id:
            raise HTTPException(
                status_code=404,
                detail="Conversation not found"
            )

        messages = session.scalars(
            select(Message)
            .where(Message.conversation_id == conversation_id)
            .order_by(Message.id.asc())
        ).all()

        return [
            {
                "role": message.role,
                "content": message.content,
                "created_at": message.created_at
            }
            for message in messages
        ]


class RenameConversationRequest(BaseModel):
    title: str = Field(min_length=1, max_length=200)

    @field_validator("title")
    @classmethod
    def validate_title(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Title cannot be empty")
        return value


# Conversation ka title manually rename/update karna
@router.patch("/conversations/{conversation_id}")
def rename_conversation(
    conversation_id: str,
    request: RenameConversationRequest,
    user_id: str = Depends(get_current_user)
):
    with SessionLocal() as session:
        conv = session.get(Conversation, conversation_id)
        if not conv or conv.user_id != user_id:
            raise HTTPException(status_code=404, detail="Conversation not found")

        conv.title = request.title
        session.commit()

        return {
            "status": "success",
            "conversation_id": conv.id,
            "title": conv.title
        }


# Conversation aur uske saare messages ko permanently delete karna
@router.delete("/conversations/{conversation_id}")
def delete_conversation(conversation_id: str, user_id: str = Depends(get_current_user)):
    with SessionLocal() as session:
        conv = session.get(Conversation, conversation_id)
        if not conv or conv.user_id != user_id:
            raise HTTPException(status_code=404, detail="Conversation not found")

        # Associated messages delete karein
        messages = session.scalars(
            select(Message).where(Message.conversation_id == conversation_id)
        ).all()
        for msg in messages:
            session.delete(msg)

        session.delete(conv)
        session.commit()

        return {
            "status": "success",
            "conversation_id": conversation_id,
            "message": "Conversation and its messages deleted successfully"
        }


# 1. Create Public Share Link
@router.post("/conversations/{conversation_id}/share")
def create_share_link(conversation_id: str, user_id: str = Depends(get_current_user)):
    with SessionLocal() as session:
        conv = session.get(Conversation, conversation_id)
        if not conv or conv.user_id != user_id:
            raise HTTPException(404, "Conversation not found")
        # Unique 12-char public token
        if not conv.share_id:
            conv.share_id = uuid.uuid4().hex[:12]
        conv.is_shared = True
        session.commit()
        return {
            "share_id": conv.share_id,
            "share_url": f"/shared/{conv.share_id}",
            "title": conv.title
        }

# 2. Public Read-Only Access (NO LOGIN REQUIRED)
@router.get("/shared/{share_id}")
def get_shared_conversation(share_id: str):
    """Koi bhi bina login kiye shared conversation read kar sakta hai"""
    with SessionLocal() as session:
        conv = session.scalar(
            select(Conversation).where(
                Conversation.share_id == share_id, 
                Conversation.is_shared == True
            )
        )
        if not conv:
            raise HTTPException(404, "Shared conversation not found or expired")
        messages = session.scalars(
            select(Message)
            .where(Message.conversation_id == conv.id)
            .order_by(Message.id.asc())
        ).all()
        return {
            "title": conv.title,
            "created_at": conv.created_at,
            "messages": [
                {"role": m.role, "content": m.content, "created_at": m.created_at}
                for m in messages
            ]
        }

# 3. Revoke Share Link
@router.delete("/conversations/{conversation_id}/share")
def revoke_share_link(conversation_id: str, user_id: str = Depends(get_current_user)):
    with SessionLocal() as session:
        conv = session.get(Conversation, conversation_id)
        if not conv or conv.user_id != user_id:
            raise HTTPException(404, "Conversation not found")
        conv.is_shared = False
        session.commit()
        return {"status": "success", "message": "Share link revoked"}

@router.get("/conversations/{conversation_id}/export")
def export_conversation(
    conversation_id: str,
    format: Literal["txt", "json", "pdf"] = "txt",
    user_id: str = Depends(get_current_user)
):
    with SessionLocal() as session:
        conv = session.get(Conversation, conversation_id)
        if not conv or conv.user_id != user_id:
            raise HTTPException(404, "Conversation not found")
        messages = session.scalars(
            select(Message)
            .where(Message.conversation_id == conversation_id)
            .order_by(Message.id.asc())
        ).all()
    filename = f"chat_{conversation_id[:8]}"
    # 1. TXT EXPORT
    if format == "txt":
        lines = [f"=== {conv.title or 'Chat Export'} ===\n"]
        for m in messages:
            speaker = "User" if m.role == "user" else "HEYNITO AI"
            lines.append(f"[{speaker}]:\n{m.content}\n" + "-"*40 + "\n")
        txt_data = "\n".join(lines)
        return StreamingResponse(
            io.BytesIO(txt_data.encode("utf-8")),
            media_type="text/plain",
            headers={"Content-Disposition": f"attachment; filename={filename}.txt"}
        )
    # 2. JSON EXPORT
    elif format == "json":
        data = {
            "conversation_id": conv.id,
            "title": conv.title,
            "created_at": conv.created_at.isoformat(),
            "messages": [
                {"role": m.role, "content": m.content, "created_at": m.created_at.isoformat()}
                for m in messages
            ]
        }
        json_data = json.dumps(data, indent=2)
        return StreamingResponse(
            io.BytesIO(json_data.encode("utf-8")),
            media_type="application/json",
            headers={"Content-Disposition": f"attachment; filename={filename}.json"}
        )
    # 3. PDF EXPORT
    elif format == "pdf":
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=letter, leftMargin=36, rightMargin=36, topMargin=36, bottomMargin=36)
        styles = getSampleStyleSheet()
        title_style = ParagraphStyle(
            name="TitleStyle",
            parent=styles["Heading1"],
            fontSize=16,
            textColor=colors.HexColor("#1A365D"),
            spaceAfter=15
        )
        user_style = ParagraphStyle(
            name="UserStyle",
            parent=styles["Normal"],
            fontSize=10,
            textColor=colors.HexColor("#2B6CB0"),
            spaceBefore=8,
            spaceAfter=4
        )
        ai_style = ParagraphStyle(
            name="AIStyle",
            parent=styles["Normal"],
            fontSize=10,
            textColor=colors.HexColor("#2D3748"),
            spaceAfter=8
        )
        story = [Paragraph(conv.title or "Conversation Export", title_style), Spacer(1, 10)]
        for m in messages:
            sender = "👤 You" if m.role == "user" else "🤖 HEYNITO AI"
            style = user_style if m.role == "user" else ai_style
            content_html = m.content.replace("\n", "<br/>")
            story.append(Paragraph(f"<b>{sender}:</b>", style))
            story.append(Paragraph(content_html, style))
            story.append(Spacer(1, 6))
        doc.build(story)
        buffer.seek(0)
        return StreamingResponse(
            buffer,
            media_type="application/pdf",
            headers={"Content-Disposition": f"attachment; filename={filename}.pdf"}
        )




    