from icalendar import Calendar
from typing import List, Dict
import io

def parse_ics(file_content: bytes) -> List[Dict]:
    gcal = Calendar.from_ical(file_content)
    events = []
    for component in gcal.walk():
        if component.name == "VEVENT":
            summary = component.get('summary')
            start = component.get('dtstart').dt
            end = component.get('dtend').dt
            description = component.get('description', '')
            
            events.append({
                "summary": str(summary),
                "start": start.isoformat(),
                "end": end.isoformat(),
                "description": str(description)
            })
    return events
