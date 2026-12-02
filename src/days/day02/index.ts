// https://adventofcode.com/2026/day/2

const distance = {
  r:  {
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
  r: 6
},
 o:  {
  y: 1,
  g: 2,
  b: 3,
  v: 4,
  r: 5,
  o: 6
},
 y:  {
  g: 1,
  b: 2,
  v: 3,
  r: 4,
  o: 5,
  y: 6
},
 g: {
  b: 1,
  v: 2,
  r: 3,
  o: 4,
  y: 5,
  g: 6
},
 b:  {
  v: 1,
  r: 2,
  o: 3,
  y: 4,
  g: 5,
  b: 6
},
 v:  {
  r: 1,
  o: 2,
  y: 3,
  g: 4,
  b: 5,
  v: 6
}
}
type Waypoints = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';
const waypointValues = 'roygbv'

const isWaypoint = (waypoint: string): waypoint is Waypoints  => {
  if(!waypointValues.includes(waypoint)) {
    return false;
  }

  return true;
}
export function part1(input: string) {
  let totalDistance = 0;
  let currentWaypoint: Waypoints = 'r';

  for(const nextWaypoint of input) {
    if(!isWaypoint(nextWaypoint)) {
      return
    }

    totalDistance += distance[currentWaypoint][nextWaypoint];
    currentWaypoint = nextWaypoint;
  };


  return totalDistance;
}

const bestWaypointSortOrder = 'rvbgyo'
export function part2(input: string) {
  const rearrangedWaypints = input.split('').sort((a, b) => bestWaypointSortOrder.indexOf(a) - bestWaypointSortOrder.indexOf(b)).join('');

  return part1(rearrangedWaypints);
}
