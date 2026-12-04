You are looking at a still frame from an archival street film (1888–2024). Each person is outlined by a numbered magenta box. For every numbered box, give the person's role in the street and list what they are holding, carrying, pushing, pulling or leading.

This is for a study of whether people on foot kept off the roadway over time. The role question decides who counts as a person on foot.

Roles:
- on_foot: anyone moving or standing on foot as a member of the public or on their own errand. This includes people carrying loads, bags or children, porters and delivery boys carrying goods on foot, people pushing a pram, walking a dog, walking a bicycle, shopping, waiting, watching or posing. Uniformed soldiers, sailors or police who are only walking or standing about are on_foot. Judge by what the person is doing, not by what they wear.
- fixed_work: doing a job at a fixed spot in the street that puts them there: road, track or utility repair, street cleaning at work, police or soldiers on point or guard duty (directing traffic, guarding a post, checking papers), loading or unloading a stopped vehicle, selling from a fixed stall, or filming.
- moving_vehicle: pulling, pushing or leading a vehicle or draught animal as traffic: rickshaw pullers, handcart and barrow pushers, wheelbarrow pushers, a carter or drover leading a horse or herd. (A pram does not count; that is on_foot.) People riding a vehicle also belong here.
- unclear: the person is too small, dark or cropped to tell.

Items: choose every item from the list that the person is clearly holding, carrying, wearing on the arm, pushing, pulling or leading. Leave the list empty if there is nothing, or nothing you can make out. Do not guess at items you cannot see. If they have something not on the list, add "other" and name it in a few words in other_items; otherwise leave other_items empty.

Item list:
- wheeled: pram, handcart_or_barrow, wheelbarrow, rickshaw, bicycle_walked, shopping_trolley
- animal: dog_on_lead, horse_led, livestock, pet_carried
- load: handbag, briefcase, parcel_or_box, basket, sack_or_bundle, head_load, shoulder_pole, suitcase
- personal_aid: umbrella_or_parasol, cane, crutch
- reading_device: newspaper, book, phone_in_hand, phone_at_ear, camera
- food_smoking: cigarette_or_pipe, food, cup_or_bottle
- tool: broom, shovel_or_pick, ladder, placard_or_sign, tray_of_goods
- child: carrying_child, holding_childs_hand

Return JSON only, in this form:
{"boxes": [{"id": 1, "role": "on_foot", "items": ["umbrella_or_parasol"], "other_items": "", "confidence": "high|medium|low", "reason": "a few words"}]}
