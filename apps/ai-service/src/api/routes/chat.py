"""Chat endpoints with streaming support."""

from typing import AsyncGenerator

from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from src.agents.chat_agent import ChatAgent
from src.core.config import settings

router = APIRouter()


class ChatMessage(BaseModel):
    """Chat message model."""

    role: str
    content: str


class ChatRequest(BaseModel):
    """Chat request model."""

    messages: list[ChatMessage]
    stream: bool = True
    model: str | None = None


class ChatResponse(BaseModel):
    """Chat response model."""

    message: ChatMessage
    usage: dict[str, int] | None = None


@router.post("")
async def chat(request: ChatRequest) -> ChatResponse | StreamingResponse:
    """Chat endpoint with optional streaming."""
    if not settings.openai_api_key and not settings.anthropic_api_key:
        raise HTTPException(
            status_code=503,
            detail="No LLM provider configured. Set OPENAI_API_KEY or ANTHROPIC_API_KEY.",
        )

    agent = ChatAgent(model=request.model)

    if request.stream:
        return StreamingResponse(
            stream_chat_response(agent, request.messages),
            media_type="text/event-stream",
        )

    response = await agent.chat(request.messages)
    return ChatResponse(
        message=ChatMessage(role="assistant", content=response),
    )


async def stream_chat_response(
    agent: ChatAgent, messages: list[ChatMessage]
) -> AsyncGenerator[str, None]:
    """Stream chat response as Server-Sent Events."""
    async for chunk in agent.stream_chat(messages):
        yield f"data: {chunk}\n\n"
    yield "data: [DONE]\n\n"
