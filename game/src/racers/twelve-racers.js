// The grid: twelve pieces from twelve different games, each its own colour and its own shape.
export const twelveRacers = [
  { key: 'pawn', name: 'Penny Pawn', short: 'PENNY', colour: '#e8322e', trim: '#fff3d6', plate: [1, 1], top: 1.0, grip: 1.03, weight: 0.9, nerve: 0.7, says: 'First over the line gets to be a queen.' },
  { key: 'knight', name: 'Sir Canter', short: 'CANTER', colour: '#2468e0', trim: '#ffd23f', plate: [3, 2], top: 1.004, grip: 0.99, weight: 1.05, nerve: 0.85, says: 'Two forward, one across.' },
  { key: 'rook', name: 'Rollo Rook', short: 'ROLLO', colour: '#f58a1f', trim: '#43301f', plate: [5, 5], top: 1.01, grip: 0.95, weight: 1.28, nerve: 0.55, says: 'Straight lines only, thank you.' },
  { key: 'queen', name: 'Dame Regina', short: 'REGINA', colour: '#7b3fd1', trim: '#ffd86b', plate: [6, 5], top: 1.008, grip: 1.0, weight: 1.0, nerve: 0.95, says: 'Any direction. Any distance.' },
  { key: 'die', name: 'Dot Sixpence', short: 'DOT', colour: '#f7f4ea', trim: '#1b1d2a', plate: [6, 6], top: 0.996, grip: 1.03, weight: 0.95, nerve: 0.6, says: 'I always roll well uphill.' },
  { key: 'eight', name: 'Otto Eight', short: 'OTTO', colour: '#23252f', trim: '#f4f4f4', plate: [4, 4], top: 1.012, grip: 0.94, weight: 1.2, nerve: 0.8, says: 'Last in the pocket wins.' },
  { key: 'skittle', name: 'Kit Skittle', short: 'KIT', colour: '#ff6fa8', trim: '#ffffff', plate: [1, 0], top: 0.994, grip: 1.05, weight: 0.85, nerve: 0.5, says: 'I get knocked down. It is the job.' },
  { key: 'top', name: 'Tilda Whirl', short: 'TILDA', colour: '#12b5b0', trim: '#ffe066', plate: [0, 3], top: 0.998, grip: 1.06, weight: 0.88, nerve: 0.65, says: 'Slow down? I would fall over.' },
  { key: 'shuttle', name: 'Birdie Volant', short: 'BIRDIE', colour: '#a5d72b', trim: '#ffffff', plate: [2, 0], top: 1.002, grip: 1.04, weight: 0.78, nerve: 0.75, says: 'Light, quick and mostly feather.' },
  { key: 'draught', name: 'Mungo Stack', short: 'MUNGO', colour: '#7a4326', trim: '#f0c987', plate: [2, 2], top: 1.006, grip: 0.96, weight: 1.22, nerve: 0.6, says: 'Crown me when we get there.' },
  { key: 'marble', name: 'Ada Glass', short: 'ADA', colour: '#1f9d55', trim: '#c9ffe5', plate: [0, 1], top: 1.004, grip: 1.0, weight: 1.1, nerve: 0.7, says: 'I can see right through you.' },
  { key: 'joker', name: 'Wild Bill', short: 'BILL', colour: '#ffcf1a', trim: '#c2185b', plate: [0, 0], top: 1.0, grip: 1.01, weight: 0.96, nerve: 1.0, says: 'I am whatever card you needed.' },
];
export const racerCalled = (key) => twelveRacers.find((r) => r.key === key) ?? twelveRacers[0];
