# mock_sensor.py - generate simulated readings
import random, time, json, sys
def get_reading():
    return {
        'device_id': 'DEVICE-001',
        'energy_kwh': random.randint(10, 200),
        'ts': int(time.time())
    }
if __name__ == '__main__':
    print(json.dumps(get_reading()))
