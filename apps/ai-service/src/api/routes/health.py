"""Health check endpoints."""

from datetime import datetime, timezone

from fastapi import APIRouter

from src.core.config import settings

router = APIRouter()


@router.get("")
async def health_check() -> dict[str, str]:
    """Health check endpoint."""
    return {
        "status": "healthy",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "service": "ai-service",
        "version": settings.version,
    }


@router.get("/ready")
async def readiness_check() -> dict[str, str | bool]:
    """Readiness check endpoint."""
    # TODO: Add checks for Redis, Milvus, LLM providers
    return {
        "ready": True,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
