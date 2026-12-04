export const airports = [
  { code: 'DEL', city: 'Delhi', name: 'Indira Gandhi International' },
  { code: 'BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj International' },
  { code: 'COK', city: 'Kochi', name: 'Cochin International' },
  { code: 'BLR', city: 'Bengaluru', name: 'Kempegowda International' },
  { code: 'NRT', city: 'Tokyo', name: 'Narita International' },
  { code: 'FCO', city: 'Rome', name: 'Leonardo da Vinci International' },
  { code: 'DPS', city: 'Denpasar', name: 'Ngurah Rai International' },
]

export const flights = [
  { id: 'vayora-101', airline: 'Air India', flightNo: 'AI 101', origin: 'DEL', destination: 'BOM', depart: '07:10', arrive: '09:20', duration: '2h 10m', stops: 'Non-stop', price: 6850, cabin: 'Economy' },
  { id: 'vayora-214', airline: 'Vistara', flightNo: 'UK 214', origin: 'DEL', destination: 'BOM', depart: '10:45', arrive: '12:55', duration: '2h 10m', stops: 'Non-stop', price: 7420, cabin: 'Economy' },
  { id: 'vayora-336', airline: 'IndiGo', flightNo: '6E 336', origin: 'BOM', destination: 'DEL', depart: '14:20', arrive: '16:35', duration: '2h 15m', stops: 'Non-stop', price: 6290, cabin: 'Economy' },
  { id: 'vayora-518', airline: 'Air India', flightNo: 'AI 518', origin: 'BLR', destination: 'COK', depart: '08:05', arrive: '09:15', duration: '1h 10m', stops: 'Non-stop', price: 4380, cabin: 'Economy' },
  { id: 'vayora-702', airline: 'Japan Airlines', flightNo: 'JL 702', origin: 'DEL', destination: 'NRT', depart: '19:50', arrive: '07:15', duration: '7h 55m', stops: 'Non-stop', price: 48200, cabin: 'Economy' },
  { id: 'vayora-840', airline: 'ITA Airways', flightNo: 'AZ 840', origin: 'DEL', destination: 'FCO', depart: '02:10', arrive: '07:40', duration: '9h 00m', stops: 'Non-stop', price: 53600, cabin: 'Economy' },
  { id: 'vayora-911', airline: 'Singapore Airlines', flightNo: 'SQ 911', origin: 'BOM', destination: 'DPS', depart: '23:40', arrive: '13:05', duration: '10h 55m', stops: '1 stop · Singapore', price: 39400, cabin: 'Economy' },
  { id: 'vayora-654', airline: 'Emirates', flightNo: 'EK 654', origin: 'COK', destination: 'DPS', depart: '04:15', arrive: '18:20', duration: '11h 35m', stops: '1 stop · Dubai', price: 42100, cabin: 'Economy' },
]
