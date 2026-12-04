import json
# Draft gold labels (Claude Opus 5.5), confidence h/m/l. To be checked by the user.
G = {
 'T01': {i: ('unclear','m') for i in [1,2,3,4,5,6]},
 'T02': {1:('roadway','m'),2:('unclear','m'),4:('roadway','l'),5:('unclear','m'),6:('unclear','m')},
 'T03': {i: ('pedestrian_area','h') for i in [1,2,3,4,5,6,7]},
 'T04': {1:('on_vehicle','m'),2:('on_vehicle','h'),3:('on_vehicle','h'),4:('on_vehicle','h'),5:('roadway','m'),6:('roadway','l')},
 'T05': {1:('crossing','m'),2:('sidewalk','l'),3:('crossing','l')},
 'T06': {1:('on_vehicle','l'),2:('roadway','m'),3:('roadway','m'),4:('on_vehicle','l')},
 'T07': {1:('sidewalk','m'),2:('sidewalk','l'),3:('sidewalk','m')},
 'T08': {i: ('sidewalk','m') for i in [1,2,3,4]},
 'T09': {i: ('pedestrian_area','m') for i in [1,2,3,4,5]},
 'T10': {i: ('off_street','h') for i in [1,2,3,4,5,6]},
 'T11': {i: ('sidewalk','h') for i in [1,2,3,4,5,6,7,8]},
 'T12': {1:('roadway','m'), **{i: ('sidewalk','l') for i in [2,3,4,5,6,7,8]}},
 'T13': {i: ('unclear','m') for i in [1,3,4]},
 'T14': {1:('roadway','l'),2:('on_vehicle','h'),3:('roadway','m')},
 'T15': {1:('sidewalk','l'),2:('sidewalk','m'),3:('sidewalk','m'),4:('sidewalk','m'),5:('sidewalk','m')},
 'T16': {i: ('sidewalk','h') for i in [1,2,3]},
 'T17': {i: ('pedestrian_area','h') for i in [1,2,3,4]},
 'T18': {i: ('unclear','m') for i in [1,2,3]},
 'T19': {i: ('unclear','l') for i in [1,2,3,4]},
 'T20': {i: ('pedestrian_area','m') for i in [1,2,3,4]},
 'T21': {i: ('sidewalk','h') for i in [1,2,3,4,5]},
 'T22': {i: ('roadway','l') for i in [1,2,3,4,5]},
 'T23': {i: ('sidewalk','m') for i in [1,2,3,4,5,6,7]},
 'T24': {i: ('pedestrian_area','h') for i in [1,2,3,4,5,6,7,8,9]},
 'T25': {i: ('unclear','l') for i in [1,3,4,5,6,7,8]},
 'T26': {i: ('sidewalk','m') for i in [1,2,3]},
 'T27': {i: ('sidewalk','h') for i in [1,2,3,4,5]},
 'T28': {i: ('pedestrian_area','h') for i in [1,2,3]},
 'T29': {1:('on_vehicle','h'),2:('pedestrian_area','m'),3:('pedestrian_area','m'),4:('on_vehicle','h'),5:('on_vehicle','h')},
 'T30': {1:('crossing','l'),2:('crossing','l'),3:('sidewalk','m'),4:('sidewalk','m')},
}
man = json.load(open('manifest.json'))
out = {}
for m in man:
    g = G[m['test_id']]
    assert sorted(g) == sorted(m['boxes']), (m['test_id'], sorted(g), m['boxes'])
    out[m['test_id']] = {str(k): {'location': v[0], 'confidence': v[1]} for k, v in g.items()}
json.dump(out, open('gold_draft.json', 'w'), indent=1)
print('ok', sum(len(v) for v in out.values()))
