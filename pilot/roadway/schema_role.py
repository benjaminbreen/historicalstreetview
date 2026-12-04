ROLES = ['on_foot', 'fixed_work', 'moving_vehicle', 'unclear']
ITEMS = {
    'wheeled': ['pram', 'handcart_or_barrow', 'wheelbarrow', 'rickshaw', 'bicycle_walked', 'shopping_trolley'],
    'animal': ['dog_on_lead', 'horse_led', 'livestock', 'pet_carried'],
    'load': ['handbag', 'briefcase', 'parcel_or_box', 'basket', 'sack_or_bundle', 'head_load', 'shoulder_pole', 'suitcase'],
    'personal_aid': ['umbrella_or_parasol', 'cane', 'crutch'],
    'reading_device': ['newspaper', 'book', 'phone_in_hand', 'phone_at_ear', 'camera'],
    'food_smoking': ['cigarette_or_pipe', 'food', 'cup_or_bottle'],
    'tool': ['broom', 'shovel_or_pick', 'ladder', 'placard_or_sign', 'tray_of_goods'],
    'child': ['carrying_child', 'holding_childs_hand'],
    'other': ['other'],
}
CATEGORY = {i: c for c, items in ITEMS.items() for i in items}
SCHEMA = {
  'type': 'object', 'additionalProperties': False, 'required': ['boxes'],
  'properties': {'boxes': {'type': 'array', 'items': {
    'type': 'object', 'additionalProperties': False,
    'required': ['id', 'role', 'items', 'other_items', 'confidence', 'reason'],
    'properties': {'id': {'type': 'integer'}, 'role': {'type': 'string', 'enum': ROLES},
                   'items': {'type': 'array', 'items': {'type': 'string', 'enum': list(CATEGORY)}},
                   'other_items': {'type': 'string'},
                   'confidence': {'type': 'string', 'enum': ['high', 'medium', 'low']},
                   'reason': {'type': 'string'}}}}}}
