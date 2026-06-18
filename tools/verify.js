const STATION_A = {
  id: 'A',
  label: '楼下慢充',
  fixedPrice: 1.4,
  power: 14,
  supportFast: false,
  supportSlow: true,
  parkingRule: 'free',
}

const STATION_B = {
  id: 'B',
  label: '200m 快/慢',
  powerFast: 120,
  powerSlow: 7,
  supportFast: true,
  supportSlow: true,
  parkingRule: 'tiered',
  parkingFreeMinutes: 30,
  parkingRatePerHour: 3,
  parkingMaxPerDay: 9,
  timeSlots: [
    { start: 0, end: 480, price: 0.6887 },
    { start: 480, end: 600, price: 1.0087 },
    { start: 600, end: 660, price: 1.3941 },
    { start: 660, end: 720, price: 1.3941 },
    { start: 720, end: 840, price: 1.0087 },
    { start: 840, end: 900, price: 1.3941 },
    { start: 900, end: 1020, price: 1.3941 },
    { start: 1020, end: 1140, price: 1.3941 },
    { start: 1140, end: 1440, price: 1.0087 },
  ],
}

const STATION_C = {
  id: 'C',
  label: '楼下快充',
  fixedPrice: 1.28,
  power: 120,
  supportFast: true,
  supportSlow: false,
  parkingRule: 'freeHour',
  parkingFreeMinutes: 60,
  parkingRatePerHour: 3,
  parkingMaxPerDay: 999,
}

function timeToMinutes(timeStr) {
  const parts = timeStr.split(':')
  return parseInt(parts[0]) * 60 + parseInt(parts[1])
}

function minutesToTime(min) {
  min = Math.round(min)
  if (min === 1440) return '24:00'
  const h = Math.floor(min / 60) % 24
  const m = min % 60
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0')
}

function calcBJTimePrice(startMin, durationMin, timeSlots) {
  if (durationMin <= 0) return 0
  let total = 0
  let remaining = durationMin
  let currentMin = startMin
  let safety = 0
  while (remaining > 0 && safety < 200) {
    safety++
    const dayMin = currentMin % 1440
    let found = false
    for (const slot of timeSlots) {
      if (dayMin >= slot.start && dayMin < slot.end) {
        const avail = slot.end - dayMin
        const take = Math.min(remaining, avail)
        total += (take / 60) * slot.price
        remaining -= take
        currentMin += take
        found = true
        break
      }
    }
    if (!found) {
      let nextStart = 1440
      for (const slot of timeSlots) {
        if (slot.start > dayMin && slot.start < nextStart) nextStart = slot.start
      }
      if (nextStart === 1440) {
        const take = 1440 - dayMin
        total += (take / 60) * timeSlots[0].price
        remaining -= take
        currentMin += take
      } else {
        const take = nextStart - dayMin
        let price = timeSlots[0].price
        for (const slot of timeSlots) {
          if (dayMin >= slot.start && dayMin < slot.end) {
            price = slot.price
            break
          }
        }
        total += (take / 60) * price
        remaining -= take
        currentMin += take
      }
    }
  }
  return total
}

function calcParkingFee(station, durationMin) {
  if (station.parkingRule === 'free') return 0
  if (station.parkingRule === 'freeHour') {
    const freeMin = station.parkingFreeMinutes || 60
    if (durationMin <= freeMin) return 0
    const extraMin = durationMin - freeMin
    const hours = Math.ceil(extraMin / 60)
    return hours * (station.parkingRatePerHour || 3)
  }
  if (station.parkingRule === 'tiered') {
    const freeMin = station.parkingFreeMinutes || 0
    if (durationMin <= freeMin) return 0
    const extraMin = durationMin - freeMin
    const hours = Math.ceil(extraMin / 60)
    let fee = hours * (station.parkingRatePerHour || 3)
    const maxFee = station.parkingMaxPerDay || 9
    if (fee > maxFee) fee = maxFee
    return fee
  }
  return 0
}

function calcStation(station, currentSOC, targetSOC, startTimeStr, isFast, batteryCapacityKwh) {
  const socDelta = targetSOC - currentSOC
  if (socDelta <= 0) {
    return { error: '目标电量需大于当前电量', total: 0, endTime: startTimeStr }
  }
  const energy = batteryCapacityKwh * (socDelta / 100)
  let power = 0
  let support = false
  if (isFast) {
    support = station.supportFast || false
    power = station.powerFast || station.power || 0
  } else {
    support = station.supportSlow || false
    power = station.powerSlow || station.power || 0
  }
  if (!support || power <= 0) return { error: isFast ? '不支持快充' : '不支持慢充', total: 0, endTime: startTimeStr }
  const durationMin = (energy / power) * 60
  let electricFee = 0
  if (station.fixedPrice !== undefined) electricFee = energy * station.fixedPrice
  else if (station.timeSlots) electricFee = calcBJTimePrice(timeToMinutes(startTimeStr), durationMin, station.timeSlots)
  const parkingFee = calcParkingFee(station, durationMin)
  const endTime = minutesToTime(timeToMinutes(startTimeStr) + durationMin)
  return { total: electricFee + parkingFee, endTime }
}

function near(a, b, eps = 0.02) {
  return Math.abs(a - b) <= eps
}

const input = { currentSOC: 12, targetSOC: 80, startTime: '19:30', isFast: false, batteryCapacityKwh: 41 }

const a = calcStation(STATION_A, input.currentSOC, input.targetSOC, input.startTime, input.isFast, input.batteryCapacityKwh)
const b = calcStation(STATION_B, input.currentSOC, input.targetSOC, input.startTime, input.isFast, input.batteryCapacityKwh)
const c = calcStation(STATION_C, input.currentSOC, input.targetSOC, input.startTime, input.isFast, input.batteryCapacityKwh)

console.log('A', a)
console.log('B', b)
console.log('C', c)

if (!near(a.total, 39.03)) throw new Error('A total mismatch: ' + a.total)
if (!near(b.total, 13.02)) throw new Error('B total mismatch: ' + b.total)
if (!('error' in c)) throw new Error('C should be unsupported')

console.log('verify ok')

