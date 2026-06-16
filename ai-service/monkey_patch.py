import litellm

_original_completion = litellm.completion

def _patched_completion(*args, **kwargs):
    # Supprimer cache_breakpoint des messages
    messages = kwargs.get("messages", [])
    for msg in messages:
        if isinstance(msg, dict):
            msg.pop("cache_breakpoint", None)
            content = msg.get("content", [])
            if isinstance(content, list):
                for block in content:
                    if isinstance(block, dict):
                        block.pop("cache_breakpoint", None)
    kwargs.pop("cache_breakpoint", None)
    return _original_completion(*args, **kwargs)

litellm.completion = _patched_completion