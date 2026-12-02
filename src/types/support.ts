export type Priority = "Low" | "Medium" | "High";

export type TicketStatus = "new" | "in_progress" | "resolved" | "closed";

export interface Agent {
  id: string;
  name: string;
  avatar: string;
  role?: string;
}

export interface Customer {
  id: string;
  name: string;
  avatar: string;
  isPriority: boolean;
  email?: string;
  phone?: string;
  whatsappNumber?: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderType: "customer" | "agent" | "system";
  content: string;
  timestamp: string;
  channel: "whatsapp" | "email" | "chat" | "sms";
  status?: "sent" | "delivered" | "read";
}

export interface Ticket {
  id: string;
  requestNumber: string;
  topic: string;
  description: string;
  priority: Priority;
  status: TicketStatus;
  date: string;
  customer: Customer;
  assignedTo?: Agent;
  messages: Message[];
  channel: "whatsapp" | "email" | "chat";
  tags?: string[];
  attachments?: { id: string; type: "image" | "file"; url: string; name?: string }[];
}

export interface PriorityCard {
  id: string;
  requestNumber: string;
  topic: string;
  description: string;
  priority: Priority;
  date: string;
  views: number;
  comments: number;
  color: "teal" | "pink" | "yellow" | "blue" | "purple";
}
