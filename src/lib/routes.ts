export interface FlightRoute {
  routeNumber: string;
  notes: string;
  departureIcao: string;
  arrivalIcao: string;
  departureAirport: string;
  arrivalAirport: string;
  flightTime: string;
  aircraft: string;
  airline: string;
}

// Taken from the route sheet supplied by the airline.
export const flightRoutes: FlightRoute[] = [
  {
    "routeNumber": "RX009",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "OEJN",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Jeddah King Abdulaziz International Airport",
    "flightTime": "1:50",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX010",
    "notes": "",
    "departureIcao": "OEJN",
    "arrivalIcao": "OERK",
    "departureAirport": "Jeddah King Abdulaziz International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "1:45",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX011",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "OEJN",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Jeddah King Abdulaziz International Airport",
    "flightTime": "1:50",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX012",
    "notes": "",
    "departureIcao": "OEJN",
    "arrivalIcao": "OERK",
    "departureAirport": "Jeddah King Abdulaziz International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "1:45",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX017",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "OEJN",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Jeddah King Abdulaziz International Airport",
    "flightTime": "1:50",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX018",
    "notes": "",
    "departureIcao": "OEJN",
    "arrivalIcao": "OERK",
    "departureAirport": "Jeddah King Abdulaziz International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "1:45",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX027",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "OEJN",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Jeddah King Abdulaziz International Airport",
    "flightTime": "1:50",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX028",
    "notes": "",
    "departureIcao": "OEJN",
    "arrivalIcao": "OERK",
    "departureAirport": "Jeddah King Abdulaziz International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "1:50",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "TBD",
    "notes": "Begins 4 February 2027; flight number and schedule TBD",
    "departureIcao": "OERK",
    "arrivalIcao": "OMAA",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Zayed International Airport",
    "flightTime": "2:00",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "TBD",
    "notes": "Begins 4 February 2027; flight number and schedule TBD",
    "departureIcao": "OMAA",
    "arrivalIcao": "OERK",
    "departureAirport": "Zayed International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "1:55",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "TBD",
    "notes": "Begins 20 January 2027; flight number and schedule TBD",
    "departureIcao": "OERK",
    "arrivalIcao": "OEMA",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Prince Mohammad Bin Abdulaziz International Airport",
    "flightTime": "1:35",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "TBD",
    "notes": "Begins 20 January 2027; flight number and schedule TBD",
    "departureIcao": "OEMA",
    "arrivalIcao": "OERK",
    "departureAirport": "Prince Mohammad Bin Abdulaziz International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "1:30",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX243",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "OMDB",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Dubai International Airport",
    "flightTime": "1:55",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX244",
    "notes": "",
    "departureIcao": "OMDB",
    "arrivalIcao": "OERK",
    "departureAirport": "Dubai International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "1:50",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX331",
    "notes": "RX0319 (second daily service)",
    "departureIcao": "OERK",
    "arrivalIcao": "HECA",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Cairo International Airport",
    "flightTime": "2:45",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX332",
    "notes": "RX0320 (second daily service)",
    "departureIcao": "HECA",
    "arrivalIcao": "OERK",
    "departureAirport": "Cairo International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "2:35",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX401",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "EGLL",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "London Heathrow Airport",
    "flightTime": "6:55",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX402",
    "notes": "",
    "departureIcao": "EGLL",
    "arrivalIcao": "OERK",
    "departureAirport": "London Heathrow Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "6:30",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX417",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "EGCC",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Manchester Airport",
    "flightTime": "7:10",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX418",
    "notes": "",
    "departureIcao": "EGCC",
    "arrivalIcao": "OERK",
    "departureAirport": "Manchester Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "6:40",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX531",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "LEMD",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Adolfo Suárez Madrid–Barajas Airport",
    "flightTime": "6:55",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX532",
    "notes": "",
    "departureIcao": "LEMD",
    "arrivalIcao": "OERK",
    "departureAirport": "Adolfo Suárez Madrid–Barajas Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "6:15",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX543",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "LEMG",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Málaga–Costa del Sol Airport",
    "flightTime": "7:05",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX544",
    "notes": "",
    "departureIcao": "LEMG",
    "arrivalIcao": "OERK",
    "departureAirport": "Málaga–Costa del Sol Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "6:25",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0697",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "VABB",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Chhatrapati Shivaji Maharaj International Airport",
    "flightTime": "4:00",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0698",
    "notes": "",
    "departureIcao": "VABB",
    "arrivalIcao": "OERK",
    "departureAirport": "Chhatrapati Shivaji Maharaj International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "4:15",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0763",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "VGHS",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Hazrat Shahjalal Airport",
    "flightTime": "5:50",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0764",
    "notes": "",
    "departureIcao": "VGHS",
    "arrivalIcao": "OERK",
    "departureAirport": "Hazrat Shahjalal Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "6:15",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX863",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "WMKK",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Kuala Lumpur International Airport",
    "flightTime": "8:00",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX864",
    "notes": "",
    "departureIcao": "WMKK",
    "arrivalIcao": "OERK",
    "departureAirport": "Kuala Lumpur International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "8:00",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0661",
    "notes": "RX0659 (additional service; alternate days)",
    "departureIcao": "OERK",
    "arrivalIcao": "OPIS",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Islamabad International Airport",
    "flightTime": "4:15",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0662",
    "notes": "RX0660 (additional service; alternate days)",
    "departureIcao": "OPIS",
    "arrivalIcao": "OERK",
    "departureAirport": "Islamabad International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "4:15",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0675",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "OPLA",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Allama Iqbal International Airport",
    "flightTime": "4:30",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0676",
    "notes": "",
    "departureIcao": "OPLA",
    "arrivalIcao": "OERK",
    "departureAirport": "Allama Iqbal International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "4:30",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0873",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "RPLL",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Ninoy Aquino International Airport",
    "flightTime": "9:50",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0874",
    "notes": "",
    "departureIcao": "RPLL",
    "arrivalIcao": "OERK",
    "departureAirport": "Ninoy Aquino International Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "9:50",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX853",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "VTBS",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Suvarnabhumi Airport",
    "flightTime": "7:20",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX854",
    "notes": "",
    "departureIcao": "VTBS",
    "arrivalIcao": "OERK",
    "departureAirport": "Suvarnabhumi Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "7:20",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX519",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "LIMC",
    "departureAirport": "Riyadh King Khaled International Airport",
    "arrivalAirport": "Milan Malpensa Airport",
    "flightTime": "6:20",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX520",
    "notes": "",
    "departureIcao": "LIMC",
    "arrivalIcao": "OERK",
    "departureAirport": "Milan Malpensa Airport",
    "arrivalAirport": "Riyadh King Khaled International Airport",
    "flightTime": "6:20",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air Virtual"
  },
  {
    "routeNumber": "RX0869",
    "notes": "",
    "departureIcao": "OERK",
    "arrivalIcao": "WIII",
    "departureAirport": "Riyadh King Khalid International Airport",
    "arrivalAirport": "Soekarno–Hatta International Airport",
    "flightTime": "9:10",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air"
  },
  {
    "routeNumber": "RX0870",
    "notes": "",
    "departureIcao": "WIII",
    "arrivalIcao": "OERK",
    "departureAirport": "Soekarno–Hatta International Airport",
    "arrivalAirport": "Riyadh King Khalid International Airport",
    "flightTime": "9:15",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air"
  },
  {
    "routeNumber": "TBD",
    "notes": "Flight number and schedule not publicly published",
    "departureIcao": "OERK",
    "arrivalIcao": "OEGS",
    "departureAirport": "Riyadh King Khalid International Airport",
    "arrivalAirport": "Prince Naif bin Abdulaziz International Airport",
    "flightTime": "",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air"
  },
  {
    "routeNumber": "TBD",
    "notes": "Flight number and schedule not publicly published",
    "departureIcao": "OEGS",
    "arrivalIcao": "OERK",
    "departureAirport": "Prince Naif bin Abdulaziz International Airport",
    "arrivalAirport": "Riyadh King Khalid International Airport",
    "flightTime": "",
    "aircraft": "Boeing 787-9",
    "airline": "Riyadh Air"
  }
];
