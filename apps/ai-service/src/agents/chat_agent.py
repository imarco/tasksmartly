"""Chat agent implementation using LangChain."""

from typing import Any, AsyncGenerator

from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
from langchain_anthropic import ChatAnthropic

from src.core.config import settings


class ChatAgent:
    """Chat agent for conversational AI."""

    def __init__(self, model: str | None = None) -> None:
        """Initialize chat agent."""
        self.model_name = model or settings.default_llm_model
        self._llm = self._create_llm()

    def _create_llm(self) -> ChatOpenAI | ChatAnthropic:
        """Create LLM instance based on configuration."""
        if settings.default_llm_provider == "anthropic" and settings.anthropic_api_key:
            return ChatAnthropic(
                model=self.model_name if "claude" in self.model_name else "claude-3-5-sonnet-latest",
                api_key=settings.anthropic_api_key,
                streaming=True,
            )
        return ChatOpenAI(
            model=self.model_name,
            api_key=settings.openai_api_key,
            streaming=True,
        )

    def _convert_messages(
        self, messages: list[dict[str, Any]]
    ) -> list[SystemMessage | HumanMessage | AIMessage]:
        """Convert message dicts to LangChain message objects."""
        result: list[SystemMessage | HumanMessage | AIMessage] = []
        for msg in messages:
            role = msg.get("role", "")
            content = msg.get("content", "")
            if role == "system":
                result.append(SystemMessage(content=content))
            elif role == "user":
                result.append(HumanMessage(content=content))
            elif role == "assistant":
                result.append(AIMessage(content=content))
        return result

    async def chat(self, messages: list[dict[str, Any]]) -> str:
        """Send messages and get a response."""
        langchain_messages = self._convert_messages(messages)
        response = await self._llm.ainvoke(langchain_messages)
        return str(response.content)

    async def stream_chat(
        self, messages: list[dict[str, Any]]
    ) -> AsyncGenerator[str, None]:
        """Stream chat response."""
        langchain_messages = self._convert_messages(messages)
        async for chunk in self._llm.astream(langchain_messages):
            if chunk.content:
                yield str(chunk.content)
