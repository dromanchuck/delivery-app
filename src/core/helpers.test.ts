import { getTodayWorkingHours, prepareProviders } from './helpers';

const workingHours = [
  { day: 'MONDAY', opening_on: '06:00', closing_on: '20:00' },
  { day: 'TUESDAY', opening_on: '06:00', closing_on: '20:00' },
  { day: 'WEDNESDAY', opening_on: '06:00', closing_on: '20:00' },
  { day: 'THURSDAY', opening_on: '06:00', closing_on: '20:00' },
  { day: 'FRIDAY', opening_on: '06:00', closing_on: '20:00' },
  { day: 'SATURDAY', opening_on: '06:00', closing_on: '20:00' },
  { day: 'SUNDAY', opening_on: '06:00', closing_on: '20:00' },
];

describe('Helpers', () => {
  it('should return today working time', () => {
    const date = new Date();

    expect(getTodayWorkingHours(workingHours)).toEqual({
      closing_on: '20:00',
      opening_on: '06:00',
      day: workingHours[date.getDay() - 1].day,
    });
  });

  it('should prepare server response', () => {
    const providers = [
      {
        address: 'Gate B E221',
        logo_url: 'https://test.com/logo.jpg',
        id: 1,
        likes: 120,
        name: 'Subway',
        preparation_time: '00:05',
        rate: { score: 4.1, scoreCounter: 87 },
        working_hours: workingHours,
      },
    ];
    const result = [
      {
        backgroundImage: 'https://test.com/logo.jpg',
        ...getTodayWorkingHours(workingHours),
        address: 'Gate B E221',
        name: 'Subway',
        preparationTime: '00:05',
        id: 1,
        likes: 120,
        score: 4.1,
        scoreCounter: 87,
      },
    ];

    expect(prepareProviders(providers)).toEqual(result);
  });
});
