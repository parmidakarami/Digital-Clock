// انتخاب عناصر html
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const dateElement = document.getElementById("date");
const weekdayElement = document.getElementById("weekday");

// تابع به روزرسانی ساعت
function updateclock() {
// گرفتن تاریخ و زمان فعلی سیستم
  const now = new Date();
// گرفتن نام روز و تاریخ
  const day = now.toLocaleDateString("en-US", { weekday: "long"});
  const today = now.toLocaleDateString("en-US", { 
    month:"long",
    day:"numeric",
    year:"numeric"   
  });
  // نمایش روز هفته و تاریخ
  dateElement.textContent = `${day} | ${today}`;
 
// گرفتن ساعت دقیقه ثانیه
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  console.log(hours, minutes, seconds);
  // نمایش ساعت با دو رقم
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");
}
// اجرا خودکار 
setInterval(updateclock, 1000);
updateclock();
