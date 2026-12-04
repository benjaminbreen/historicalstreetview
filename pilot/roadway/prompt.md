You are labelling where each pedestrian stands in a still frame from an archival street film (1888–2009). Each person is outlined by a numbered magenta box. Give one label per numbered box.

Labels:
- sidewalk: on a raised pavement or footway beside a vehicle carriageway, including café terraces and the area just in front of shop fronts.
- roadway: in the vehicle carriageway (including tram or streetcar tracks) away from an intersection or marked crosswalk.
- crossing: in the carriageway at an intersection corner or on a marked crosswalk, crossing the street.
- pedestrian_area: a space with no motor traffic lane: pier, quay, bridge footway, plaza, park, beach, pedestrian-only street, market square, promenade or bike path.
- no_curb_street: a street that carries vehicles but has no visible curb or footway separating pedestrians from vehicles (unpaved or rural street, shared lane).
- on_vehicle: riding, driving or boarding a vehicle (streetcar, carriage, cart, car, bicycle).
- off_street: on steps, a porch, a doorway threshold, a platform or other private or building ground.
- unclear: the ground under the person, and the surrounding context, do not let you decide (for example a close-up with no ground visible, or snow hiding the curb).

Judge from where the person's feet are, if visible, and from the surrounding street layout. Use unclear rather than guessing.

Return JSON only, in this form:
{"boxes": [{"id": 1, "location": "sidewalk", "confidence": "high|medium|low", "reason": "a few words"}]}
