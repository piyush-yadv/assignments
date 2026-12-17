const connections = [
  {
    city: "Mumbai",
    connection: ["Bangalore", "New Delhi"],
  },
  {
    city: "New Delhi",
    connection: ["Bangalore", "Mumbai", "Kolkata"],
  },
  {
    city: "Bangalore",
    connection: ["Chennai", "Mumbai"],
  },
  {
    city: "Kolkata",
    connection: ["Shillong"],
  },
  {
    city: "Shillong",
    connection: ["Guwahati"],
  },
];

const isRoute = function (connections, start, destination) {
  const points = [start];

  for (const point of points) {
    for (const { city, connection } of connections) {
      if (point === city) {
        for (const con of connection) {
          if (!points.includes(con)) points.push(con);
        }
        break;
      }
    }
    if (points.includes(destination)) return true;
  }
  return false;
}

console.log(isRoute(connections, "Kolkata", "Shillong"));