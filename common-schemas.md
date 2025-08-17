# Common Schemas

## Exam
```json
{
  "id": "auto-or-manual",
  "title": "Java Basics Quiz",
  "description": "Covers variables, loops, functions",
  "durationMinutes": 10,
  "questions": [
    {
      "text": "Which is NOT a primitive type in Java?",
      "options": ["int", "boolean", "String", "double"],
      "answerIndex": 2
    }
  ]
}
```

## Result
```json
{
  "userId": "firebase-uid",
  "examId": "exam-id",
  "score": 9,
  "startedAt": "timestamp",
  "submittedAt": "timestamp",
  "answers": [2,0,1,3,1,2,1,0,3,1]
}
```
