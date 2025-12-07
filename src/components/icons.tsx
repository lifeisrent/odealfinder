import {
  ShoppingBasket,
  type LucideProps,
  Home,
  Bot,
  LogIn,
  LayoutDashboard,
  FileUp,
  List,
  MessageSquare,
  LogOut,
  User,
  Heart,
  MapPin,
  Phone,
  Clock,
  CalendarDays,
  ListTodo,
  Sparkles,
  ThumbsUp,
  Tag,
  PenSquare,
  Trash2,
  Star,
  Users,
} from 'lucide-react';

// You can find more icons at https://lucide.dev/
const Google = (props: LucideProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    width="48px"
    height="48px"
    {...props}
  >
    <path
      fill="#FFC107"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
    />
    <path
      fill="#FF3D00"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
    />
    <path
      fill="#1976D2"
      d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C42.022,35.244,44,30.036,44,24C44,22.659,43.862,21.35,43.611,20.083z"
    />
  </svg>
);

const Naver = (props: LucideProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    {...props}
  >
    <path fill="#03C75A" d="M16.273 12.845L7.727 0H0v24h7.727V11.155L16.273 24H24V0h-7.727z" />
  </svg>
);

const Kakao = (props: LucideProps) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        {...props}
    >
        <path fill="#FFEB00" d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z"/>
        <path fill="#3C1E1E" d="M8.293 6.438c.03-.222.04-.403.03-.544-.01-.142-.04-.27-.08-.386a.54.54 0 0 0-.21-.24c-.11-.06-.23-.09-.37-.09-.23 0-.43.09-.6.26-.17.17-.26.38-.26.63 0 .23.08.43.25.59.17.16.38.25.63.25.2 0 .37-.06.51-.18.14-.12.22-.27.24-.45zm3.414 4.148c.14-.14.21-.3.21-.48 0-.2-.08-.36-.23-.49a.62.62 0 0 0-.48-.2c-.22 0-.4.07-.53.2-.13.13-.2.3-.2.49 0 .18.07.34.21.48.14.14.3.21.49.21.18 0 .35-.07.48-.21zM12 2c5.523 0 10 3.582 10 8s-4.477 8-10 8c-5.522 0-10-3.582-10-8s4.478-8 10-8zm-3.707 5.826c.01.11.02.22.02.34 0 .2-.02.39-.07.56-.05.17-.12.33-.21.46-.22.36-.53.62-.9.78-.38.16-.8.24-1.25.24-.46 0-.88-.08-1.25-.24-.37-.16-.68-.42-.9-.78-.09-.13-.16-.29-.21-.46-.05-.17-.07-.36-.07-.56 0-.12.01-.23.02-.34.01-.11.02-.22.02-.33 0-.21-.02-.4-.06-.57s-.1-.32-.17-.45c-.07-.13-.16-.24-.26-.34-.1-.1-.2-.17-.32-.22-.12-.05-.24-.07-.36-.07-.15 0-.28.03-.4.08-.12.05-.22.13-.29.23-.07.1-.12.2-.15.31-.03.11-.04.22-.04.33 0 .42.1.77.3 1.05.2.28.47.52.81.71.34.19.73.34 1.18.44.45.1.88.16 1.3.16.42 0 .85-.05 1.3-.16.45-.1.84-.25 1.18-.44.34-.19.61-.43.81-.71.2-.28.3-.63.3-1.05 0-.11-.01-.22-.04-.33-.03-.11-.08-.21-.15-.31-.07-.1-.17-.18-.29-.23-.12-.05-.25-.08-.4-.08-.12 0-.24.02-.36.07s-.22.12-.32.22c-.1.1-.19.21-.26.34-.07.13-.13.28-.17.45-.04.17-.06.36-.06.57zm7.414 2.756c.07.1.13.2.18.3.05.1.09.2.12.31.03.11.04.22.04.34s-.01.23-.04.34a.79.79 0 0 1-.12.31c-.05.1-.11.2-.18.3-.07.1-.15.18-.24.24-.09.06-.19.1-.3.12-.11.02-.22.03-.34.03-.18 0-.35-.03-.52-.09-.17-.06-.32-.14-.46-.25l-2.47-2.47v2.44c0 .24-.09.45-.26.62-.17.17-.38.26-.62.26-.24 0-.45-.09-.62-.26-.17-.17-.26-.38-.26-.62V7.128c0-.24.09.45.26-.62.17-.17.38-.26.62-.26.24 0 .45.09.62.26.17.17.26.38.26.62v3.39l2.4-2.4c.14-.14.3-.23.48-.28.18-.05.36-.05.52.01.16.06.3.15.41.28.11.13.17.28.17.45 0 .15-.04.29-.12.42z"/>
    </svg>
);


export const Icons = {
  Logo: (props: LucideProps) => <ShoppingBasket {...props} />,
  Home: (props: LucideProps) => <Home {...props} />,
  Bot: (props: LucideProps) => <Bot {...props} />,
  LogIn: (props: LucideProps) => <LogIn {...props} />,
  Dashboard: (props: LucideProps) => <LayoutDashboard {...props} />,
  Upload: (props: LucideProps) => <FileUp {...props} />,
  ProductList: (props: LucideProps) => <List {...props} />,
  Comments: (props: LucideProps) => <MessageSquare {...props} />,
  Logout: (props: LucideProps) => <LogOut {...props} />,
  User: (props: LucideProps) => <User {...props} />,
  Favorite: (props: LucideProps) => <Heart {...props} />,
  MapPin: (props: LucideProps) => <MapPin {...props} />,
  Phone: (props: LucideProps) => <Phone {...props} />,
  Clock: (props: LucideProps) => <Clock {...props} />,
  Calendar: (props: LucideProps) => <CalendarDays {...props} />,
  AllProducts: (props: LucideProps) => <ListTodo {...props} />,
  AskAI: (props: LucideProps) => <Sparkles {...props} />,
  Like: (props: LucideProps) => <ThumbsUp {...props} />,
  Tag: (props: LucideProps) => <Tag {...props} />,
  Edit: (props: LucideProps) => <PenSquare {...props} />,
  Delete: (props: LucideProps) => <Trash2 {...props} />,
  Star: (props: LucideProps) => <Star {...props} />,
  Users: (props: LucideProps) => <Users {...props} />,
  Google: (props: LucideProps) => <Google {...props} />,
  Naver: (props: LucideProps) => <Naver {...props} />,
  Kakao: (props: LucideProps) => <Kakao {...props} />,
};
