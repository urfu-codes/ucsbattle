type ParticipationStep = {
  title: string;
  description: string;
  href?: string;
  linkText?: string;
};

export const ParticipationSteps: ParticipationStep[] = [
  {
    title: "Выберите соревнование",
    description:
      "Определите формат, который соответствует вашим интересам и навыкам",
    href: "#competitions",
    linkText: "Выбрать соревнование",
  },
  {
    title: "Подайте заявку",
    description: "Заполните регистрационную форму и укажите данные участников",
    href: "#registration",
    linkText: "Подать заявку",
  },
  {
    title: "Пройдите отбор",
    description: "Выполните отборочное задание в установленный срок",
  },
  {
    title: "Выйдите в финал",
    description:
      "Участники, успешно прошедшие отбор, получат приглашение на очный этап",
  },
  {
    title: "Покажите результат",
    description:
      "Решайте задачи, представьте свои решения экспертам и боритесь за победу",
  },
];
