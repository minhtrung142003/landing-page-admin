import dayjs from 'dayjs';
import '../../assets/other/vi';

export const getTimeAgo = (time: Date | string) => {
  const inputDate = dayjs.utc(time).tz();
  const diffDays = dayjs().diff(inputDate, 'day');

  if (diffDays > 7) {
    return inputDate.format('DD/MM/YYYY');
  }

  return inputDate.fromNow();
};
