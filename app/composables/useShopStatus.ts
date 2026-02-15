export const useShopStatus = () => {
  const now = ref(new Date());
  let intervalId: ReturnType<typeof setInterval> | null = null;

  const updateTime = () => {
    now.value = new Date();
  };

  onMounted(() => {
    updateTime();
    intervalId = setInterval(updateTime, 60000); // Update every minute
  });

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId);
  });

  const getShopStatus = (shop: any) => {
    if (!shop) return { isOpen: false, text: "読み込み中" };

    // 1. Manual Override: If regular_schedule is empty or not set, fall back to is_open
    if (
      !shop.regular_schedule ||
      Object.keys(shop.regular_schedule).length === 0
    ) {
      return {
        isOpen: shop.is_open,
        text: shop.is_open ? "営業中" : "準備中",
      };
    }

    // 2. Granular Schedule Logic
    const days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
    const dayIndex = now.value.getDay();
    const currentDayKey = days[dayIndex];

    if (!currentDayKey) return { isOpen: false, text: "エラー" };

    const todaySchedule = shop.regular_schedule[currentDayKey];

    if (!todaySchedule || !todaySchedule.isOpen) {
      return {
        isOpen: false,
        text: "本日定休日",
      };
    }

    if (!todaySchedule.open || !todaySchedule.close) {
      return {
        isOpen: false,
        text: "時間未設定",
      };
    }

    const currentTime = now.value.getHours() * 60 + now.value.getMinutes();

    const [openHour, openMinute] = todaySchedule.open.split(":").map(Number);
    const openTime = openHour * 60 + openMinute;

    const [closeHour, closeMinute] = todaySchedule.close.split(":").map(Number);
    const closeTime = closeHour * 60 + closeMinute;

    const isOpen = currentTime >= openTime && currentTime < closeTime;

    return {
      isOpen,
      text: isOpen ? "営業中" : "準備中", // Could be "営業時間外"
    };
  };

  return {
    getShopStatus,
    now, // Exporting now mostly for debugging or if needed elsewhere
  };
};
