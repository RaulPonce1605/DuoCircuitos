"""Crea o actualiza el superusuario de demo con los datos de `backend/.env`.

Uso: `uv run python -m app.seed_superuser`
"""

import asyncio
import sys

from app.core.db import get_session_factory
from app.services.superuser import ensure_superuser


async def _run() -> int:
    async with get_session_factory()() as db:
        user = await ensure_superuser(db)
        if user is None:
            print("Faltan SUPERUSER_EMAIL o SUPERUSER_PASSWORD en backend/.env.", file=sys.stderr)
            return 1
        await db.commit()
        print(f"Superusuario listo: {user.email}")
        return 0


def main() -> int:
    return asyncio.run(_run())


if __name__ == "__main__":
    sys.exit(main())
