"""Task analysis agent using LangGraph."""

import json
from typing import Any, TypedDict

from langchain_core.messages import HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
from langgraph.graph import StateGraph, END

from src.core.config import settings


class TaskState(TypedDict):
    """State for task analysis workflow."""

    task_description: str
    context: str | None
    subtasks: list[str]
    complexity: str
    priority: str
    insights: str


class TaskAgent:
    """Agent for task analysis and suggestions."""

    def __init__(self) -> None:
        """Initialize task agent."""
        self._llm = ChatOpenAI(
            model=settings.default_llm_model,
            api_key=settings.openai_api_key,
            temperature=0.7,
        )
        self._workflow = self._build_workflow()

    def _build_workflow(self) -> StateGraph:
        """Build the LangGraph workflow for task analysis."""
        workflow = StateGraph(TaskState)

        # Add nodes
        workflow.add_node("analyze", self._analyze_node)
        workflow.add_node("estimate", self._estimate_node)
        workflow.add_node("prioritize", self._prioritize_node)

        # Add edges
        workflow.set_entry_point("analyze")
        workflow.add_edge("analyze", "estimate")
        workflow.add_edge("estimate", "prioritize")
        workflow.add_edge("prioritize", END)

        return workflow.compile()

    async def _analyze_node(self, state: TaskState) -> dict[str, Any]:
        """Analyze task and break into subtasks."""
        system_prompt = """You are a task analysis expert. Given a task description,
        break it down into actionable subtasks. Return a JSON object with:
        - subtasks: array of subtask strings
        - insights: brief analysis of the task"""

        response = await self._llm.ainvoke(
            [
                SystemMessage(content=system_prompt),
                HumanMessage(
                    content=f"Task: {state['task_description']}\nContext: {state.get('context', 'None')}"
                ),
            ]
        )

        try:
            result = json.loads(str(response.content))
            return {
                "subtasks": result.get("subtasks", []),
                "insights": result.get("insights", ""),
            }
        except json.JSONDecodeError:
            return {
                "subtasks": [state["task_description"]],
                "insights": str(response.content),
            }

    async def _estimate_node(self, state: TaskState) -> dict[str, str]:
        """Estimate task complexity."""
        system_prompt = """You are a project estimation expert.
        Given subtasks, estimate the overall complexity.
        Return only one of: 'low', 'medium', 'high', 'very_high'"""

        response = await self._llm.ainvoke(
            [
                SystemMessage(content=system_prompt),
                HumanMessage(content=f"Subtasks: {state['subtasks']}"),
            ]
        )

        complexity = str(response.content).strip().lower()
        if complexity not in ["low", "medium", "high", "very_high"]:
            complexity = "medium"

        return {"complexity": complexity}

    async def _prioritize_node(self, state: TaskState) -> dict[str, str]:
        """Suggest task priority."""
        system_prompt = """You are a task prioritization expert.
        Given a task with its complexity, suggest priority.
        Return only one of: 'low', 'medium', 'high', 'urgent'"""

        response = await self._llm.ainvoke(
            [
                SystemMessage(content=system_prompt),
                HumanMessage(
                    content=f"Task: {state['task_description']}\nComplexity: {state['complexity']}"
                ),
            ]
        )

        priority = str(response.content).strip().lower()
        if priority not in ["low", "medium", "high", "urgent"]:
            priority = "medium"

        return {"priority": priority}

    async def analyze_task(
        self, task_description: str, context: str | None = None
    ) -> dict[str, Any]:
        """Analyze a task using the workflow."""
        initial_state: TaskState = {
            "task_description": task_description,
            "context": context,
            "subtasks": [],
            "complexity": "",
            "priority": "",
            "insights": "",
        }

        result = await self._workflow.ainvoke(initial_state)

        return {
            "subtasks": result["subtasks"],
            "estimated_complexity": result["complexity"],
            "suggested_priority": result["priority"],
            "insights": result["insights"],
        }

    async def suggest_tasks(
        self, current_tasks: list[str], user_context: str | None = None
    ) -> dict[str, Any]:
        """Suggest next tasks based on current state."""
        system_prompt = """You are a productivity coach. Given the user's current tasks,
        suggest what they should focus on next. Return a JSON object with:
        - suggestions: array of suggested next actions
        - reasoning: brief explanation of your suggestions"""

        response = await self._llm.ainvoke(
            [
                SystemMessage(content=system_prompt),
                HumanMessage(
                    content=f"Current tasks: {current_tasks}\nContext: {user_context or 'None'}"
                ),
            ]
        )

        try:
            result = json.loads(str(response.content))
            return {
                "suggestions": result.get("suggestions", []),
                "reasoning": result.get("reasoning", ""),
            }
        except json.JSONDecodeError:
            return {
                "suggestions": [],
                "reasoning": str(response.content),
            }
