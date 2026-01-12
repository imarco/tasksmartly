"""Milvus vector store service for RAG."""

from typing import Any

from pymilvus import MilvusClient, DataType

from src.core.config import settings


class VectorStoreService:
    """Vector store service using Milvus."""

    COLLECTION_NAME = "tasksmartly_documents"
    DIMENSION = 1536  # OpenAI embedding dimension

    def __init__(self) -> None:
        """Initialize Milvus client."""
        self._client = MilvusClient(
            uri=f"http://{settings.milvus_host}:{settings.milvus_port}"
        )
        self._ensure_collection()

    def _ensure_collection(self) -> None:
        """Ensure the collection exists."""
        if not self._client.has_collection(self.COLLECTION_NAME):
            schema = self._client.create_schema(auto_id=True, enable_dynamic_field=True)
            schema.add_field("id", DataType.INT64, is_primary=True)
            schema.add_field("embedding", DataType.FLOAT_VECTOR, dim=self.DIMENSION)
            schema.add_field("content", DataType.VARCHAR, max_length=65535)
            schema.add_field("metadata", DataType.JSON)

            index_params = self._client.prepare_index_params()
            index_params.add_index(
                field_name="embedding",
                index_type="IVF_FLAT",
                metric_type="COSINE",
                params={"nlist": 1024},
            )

            self._client.create_collection(
                collection_name=self.COLLECTION_NAME,
                schema=schema,
                index_params=index_params,
            )

    async def add_documents(
        self,
        contents: list[str],
        embeddings: list[list[float]],
        metadata: list[dict[str, Any]] | None = None,
    ) -> list[int]:
        """Add documents to the vector store."""
        data = [
            {
                "embedding": emb,
                "content": content,
                "metadata": meta or {},
            }
            for content, emb, meta in zip(
                contents, embeddings, metadata or [{} for _ in contents]
            )
        ]

        result = self._client.insert(collection_name=self.COLLECTION_NAME, data=data)
        return list(result["ids"])

    async def search(
        self,
        query_embedding: list[float],
        top_k: int = 5,
        filter_expr: str | None = None,
    ) -> list[dict[str, Any]]:
        """Search for similar documents."""
        results = self._client.search(
            collection_name=self.COLLECTION_NAME,
            data=[query_embedding],
            limit=top_k,
            filter=filter_expr,
            output_fields=["content", "metadata"],
        )

        return [
            {
                "id": hit["id"],
                "score": hit["distance"],
                "content": hit["entity"]["content"],
                "metadata": hit["entity"]["metadata"],
            }
            for hit in results[0]
        ]

    async def delete_documents(self, ids: list[int]) -> None:
        """Delete documents by ID."""
        self._client.delete(
            collection_name=self.COLLECTION_NAME,
            filter=f"id in {ids}",
        )
