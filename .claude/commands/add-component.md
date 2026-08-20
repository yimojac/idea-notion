---
name: add-component
description: 새로운 React 컴포넌트를 src/components/ 폴더에 생성합니다. TypeScript와 Tailwind CSS를 사용합니다.
argument-hint: "<component-name> — 생성할 컴포넌트의 이름 (PascalCase, 예: Button, Modal, Card)"
---

사용자가 요청한 컴포넌트 이름은 `$1` 입니다.

다음 작업을 수행해주세요:

1. **파일 경로 결정**: `src/components/$1.tsx` 경로에 새 파일을 생성합니다.
   - 예: `add-component Button` → `src/components/Button.tsx`

2. **React 함수형 컴포넌트 템플릿 작성**:
   - TypeScript 사용 (props 타입 정의 포함)
   - 기본 구조: 
     ```typescript
     interface ${ComponentName}Props {
       // 필요한 props 추가
     }

     export function ${ComponentName}({ }: ${ComponentName}Props) {
       return (
         <div className="...">
           {/* 컴포넌트 내용 */}
         </div>
       )
     }
     ```
   - Tailwind CSS 클래스 사용 예시 포함 (예: `className="flex items-center justify-center"`)
   - JSDoc 주석으로 컴포넌트 설명 추가

3. **생성 완료 후 피드백**:
   - 생성된 파일 경로 확인
   - 컴포넌트를 `src/components/` 에 정상 생성되었는지 확인
