
/**
 * FAREWELL CARD CONFIGURATION
 * Edit these values to personalize the digital card.
 */
export const CARD_CONFIG = {
  // Recipient Information
  recipientName: "Quyên",
  senderName: "Từ Chị ❤️",
  
  // Farewell Message - The specific letter requested
  loveMessage: `Gửi Quyên,

Dù thời gian chúng ta quen biết và làm việc cùng nhau không quá dài, nhưng cũng đủ để để lại trong chị nhiều điều đáng nhớ.

Nhớ ngày đầu em bước vào FT, nhìn style lạnh lùng của em, với tính cách của chị lúc đó, chị đã nghĩ chắc sẽ rất khó để tụi mình trở thành bạn.

Chị cũng không nhớ chính xác là mình bắt đầu nói chuyện với nhau từ khi nào nữa. Chỉ biết rằng, càng tiếp xúc, chị càng quý con người của em — bởi năng lượng tích cực mà em mang lại, bởi sự thẳng tính và cá tính có phần mạnh mẽ rất riêng của em.

Đôi lúc, trong một vài hoàn cảnh, chị cũng không kiểm soát được lời nói của mình, có thể khiến em hiểu lầm hoặc không vui. Nhưng không sao, mọi chuyện rồi cũng ổn cả rồi kk. Và đến hôm nay, tụi mình vẫn vui vẻ với nhau như vậy.

Bên cạnh vẻ mạnh mẽ bên ngoài, chị biết em là một cô bé rất yếu đuối... Chị hy vọng em luôn giữ được nụ cười và năng lượng này nhé. Dù mai này ở môi trường mới, chị chúc em luôn tự tin, gặt hái được nhiều thành công và luôn là chính mình. 

Cảm ơn em vì quãng thời gian qua đã cùng chị sẻ chia công việc và những câu chuyện nhỏ nhặt trong cuộc sống. Thương em nhiều!`,
  
  shortQuote: "Mỗi cuộc gặp gỡ đều là một nhân duyên tốt đẹp.",
  
  // Media URLs - 30 images with varying aspect ratios
  images: Array.from({ length: 30 }, (_, i) => {
    const width = 600;
    const height = [400, 600, 800, 900, 1000][i % 5];
    return `https://picsum.photos/seed/${i + 100}/${width}/${height}`;
  }),
  
  // Background Music URL (MP3) - Calm piano/instrumental
  musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  
  colors: {
    background: "bg-sky-50",
    accent: "text-sky-600",
    primary: "bg-sky-400",
    secondary: "bg-blue-50"
  },
  
  labels: {
    tapToOpen: "Nhấn để mở thiệp 💙",
    replay: "Xem lại từ đầu",
    pause: "Tạm dừng nhạc",
    play: "Phát nhạc",
    galleryTitle: "Ký ức của tụi mình"
  }
};
