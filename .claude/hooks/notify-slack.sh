#!/bin/bash

# Claude Code Stop 이벤트에서 Slack으로 알림 전송
# stdin으로 들어오는 JSON을 파싱해 Slack Incoming Webhook에 메시지 POST

# Webhook URL 미설정 시 조용히 종료
if [ -z "$SLACK_WEBHOOK_URL" ]; then
  exit 0
fi

# stdin에서 JSON 페이로드 읽음
input=$(cat)

# jq가 없으면 종료
if ! command -v jq &> /dev/null; then
  exit 0
fi

# JSON 파싱
session_id=$(echo "$input" | jq -r '.session_id // "unknown"')
last_message=$(echo "$input" | jq -r '.last_assistant_message // ""' | cut -c1-200)
stop_reason=$(echo "$input" | jq -r '.stop_reason // "completed"')

# 메시지가 비어있으면 기본값
if [ -z "$last_message" ]; then
  last_message="(응답 없음)"
fi

# Slack 메시지 페이로드 구성
slack_payload=$(jq -n \
  --arg title "Claude Code 응답 완료" \
  --arg session "$session_id" \
  --arg reason "$stop_reason" \
  --arg message "$last_message" \
  '{
    "blocks": [
      {
        "type": "header",
        "text": {
          "type": "plain_text",
          "text": $title
        }
      },
      {
        "type": "section",
        "fields": [
          {
            "type": "mrkdwn",
            "text": "*세션 ID*\n`" + $session + "`"
          },
          {
            "type": "mrkdwn",
            "text": "*상태*\n" + $reason
          }
        ]
      },
      {
        "type": "section",
        "text": {
          "type": "mrkdwn",
          "text": "*마지막 응답*\n" + $message
        }
      }
    ]
  }')

# Slack Webhook에 POST (타임아웃 5초)
# stdin으로 파이프해서 전달하면 Git Bash에서 UTF-8이 코드페이지로 변환되지 않음
echo -n "$slack_payload" | curl -s -X POST "$SLACK_WEBHOOK_URL" \
  -H 'Content-Type: application/json' \
  --data-binary @- \
  --max-time 5 \
  > /dev/null 2>&1

exit 0
