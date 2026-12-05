from fastapi import FastAPI

app = FastAPI(title="Internship and Industrial Attachment Portal API")


@app.get("/health")
async def health_check() -> dict[str, str]:
    return {"status": "ok"}
