export interface Chat {
    id: number;
    partner: string;
    lastMessage: string;
    sender: string;
  }
  
export interface Message {
    id: number
    username: string;
    recipient: string;
    message: string;
  }