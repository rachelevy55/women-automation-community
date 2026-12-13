# מודל הנתונים

הנתונים נשמרים בקובץ `assets/data.js`. כך הם מתחברים:

```mermaid
erDiagram
    FIELD ||--o{ MEMBER : "מסווג"
    MEMBER ||--o{ SKILL : "יודעת"
    EVENT }o--|| COMMUNITY : "שייך ל"
    COMMUNITY ||--|| EVENT : "המפגש הבא"
    COMMUNITY ||--o{ TIP : "טיפ יומי"

    COMMUNITY { string demoNow  string nextMeetingId }
    FIELD     { string key  string label  string icon }
    MEMBER    { string name  string field  string city }
    SKILL     { string name }
    EVENT     { string id  date date  string time  string title  string place  bool real }
    TIP       { string text }
```
