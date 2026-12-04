ACTS = ['pedestrian', 'working', 'unclear']
SCHEMA = {
  'type': 'object', 'additionalProperties': False, 'required': ['boxes'],
  'properties': {'boxes': {'type': 'array', 'items': {
    'type': 'object', 'additionalProperties': False, 'required': ['id', 'activity', 'confidence', 'reason'],
    'properties': {'id': {'type': 'integer'}, 'activity': {'type': 'string', 'enum': ACTS},
                   'confidence': {'type': 'string', 'enum': ['high', 'medium', 'low']},
                   'reason': {'type': 'string'}}}}}}
