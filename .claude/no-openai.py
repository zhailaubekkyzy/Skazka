#!/usr/bin/env python3
# Блокирует любые команды Claude Code, которые обращаются к OpenAI API напрямую.
# Ключ OpenAI — только для сайта (api/*.js на Vercel). Решение Томирис 18.12.2026.
import json,sys,re
d=json.load(sys.stdin)
t=json.dumps(d.get("tool_input",{}),ensure_ascii=False).lower()
if re.search(r"api\.openai\.com|from openai import|import openai|openai\.(images|chat|responses)",t):
    print("Запрещено: Claude не вызывает OpenAI API сам. Ключ OpenAI — только для сайта. Для картинок используйте Higgsfield или рисуйте кодом.",file=sys.stderr)
    sys.exit(2)
