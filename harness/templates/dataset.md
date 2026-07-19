# Dataset — <project>

Failure definition context: see spec/failure-modes.md once stage 2 runs.

## Example E<n> — <one-line user intent>   [happy | adversarial]
- **Input:** <exact user input / command sequence>
- **Trajectory:**
  1. <step the system should take>
  2. ...
- **Output:** <end state that counts as success>
- **Guards:** <failure modes this example will guard, filled in stage 2>
- **Expertise:** <ok | NEEDS-EXPERT: reason>

---

## KKUU — this dataset
- **KK:** <user behaviors covered>
- **KU:** <behaviors we know we haven't imagined>
- **UK:** <behaviors we'd only spot in logs>
- **UU stance:** <why the adversarial examples exist / tolerance approach>
