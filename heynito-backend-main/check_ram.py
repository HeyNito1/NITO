
import psutil
import os

process = psutil.Process(os.getpid())

print("Chatbot RAM usage:",
      round(process.memory_info().rss / (1024 ** 2), 2), "MB")

print("Total system RAM:",
      round(psutil.virtual_memory().total / (1024 ** 3), 2), "GB")

