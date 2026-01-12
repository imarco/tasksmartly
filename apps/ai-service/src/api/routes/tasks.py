"""Task AI endpoints."""

from fastapi import APIRouter
from pydantic import BaseModel

from src.agents.task_agent import TaskAgent

router = APIRouter()


class TaskAnalyzeRequest(BaseModel):
    """Request to analyze a task."""

    task_description: str
    context: str | None = None


class TaskAnalyzeResponse(BaseModel):
    """Response from task analysis."""

    subtasks: list[str]
    estimated_complexity: str
    suggested_priority: str
    insights: str


class TaskSuggestRequest(BaseModel):
    """Request for task suggestions."""

    current_tasks: list[str]
    user_context: str | None = None


class TaskSuggestResponse(BaseModel):
    """Response with task suggestions."""

    suggestions: list[str]
    reasoning: str


@router.post("/analyze")
async def analyze_task(request: TaskAnalyzeRequest) -> TaskAnalyzeResponse:
    """Analyze a task and break it down into subtasks."""
    agent = TaskAgent()
    result = await agent.analyze_task(
        task_description=request.task_description,
        context=request.context,
    )
    return TaskAnalyzeResponse(**result)


@router.post("/suggest")
async def suggest_tasks(request: TaskSuggestRequest) -> TaskSuggestResponse:
    """Suggest next tasks based on current context."""
    agent = TaskAgent()
    result = await agent.suggest_tasks(
        current_tasks=request.current_tasks,
        user_context=request.user_context,
    )
    return TaskSuggestResponse(**result)
