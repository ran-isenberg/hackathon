from service.logic.remark import check_remark
from service.models.events import Episode, Evidence

TOM = Evidence(profile='Tom', app='prime_video', season=2, episode=3, times=2, last_seen='x', days_ago=14, furthest=Episode(season=2, episode=4))


def test_check_remark():
    assert check_remark({'text': 'x' * 200, 'spice': 5}, [TOM]) == ('x' * 140, 4)
    assert check_remark({'text': '', 'spice': 2}, [TOM]) == ('Tom has already seen this. 2×.', 2)
