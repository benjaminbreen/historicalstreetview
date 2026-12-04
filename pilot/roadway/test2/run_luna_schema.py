LOCS = ['sidewalk','roadway','crossing','pedestrian_area','no_curb_street','on_vehicle','off_street','unclear']
SCHEMA = {
  'type': 'object', 'additionalProperties': False, 'required': ['boxes'],
  'properties': {'boxes': {'type': 'array', 'items': {
    'type': 'object', 'additionalProperties': False, 'required': ['id','location','confidence','reason'],
    'properties': {'id': {'type': 'integer'}, 'location': {'type': 'string', 'enum': LOCS},
                   'confidence': {'type': 'string', 'enum': ['high','medium','low']},
                   'reason': {'type': 'string'}}}}}}
