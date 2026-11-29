"""Metadata-only request diagnostics. Do not log exception text, URLs or payloads."""

import logging


def configure_logging(level: str) -> None:
    logger = logging.getLogger("companion_api")
    if not logger.handlers:
        handler = logging.StreamHandler()
        handler.setFormatter(logging.Formatter("%(levelname)s %(name)s %(message)s"))
        logger.addHandler(handler)
    logger.setLevel(level)
    logger.propagate = False
