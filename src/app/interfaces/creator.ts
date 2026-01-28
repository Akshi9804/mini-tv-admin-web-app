export interface Creator {
    id: string;
  email: string;
  name: string;
  dob: string;       
  role: 'CREATOR' | string;
  status: 'ACTIVE' | 'INACTIVE' | string;
  displayPic: string | null;
  createdAt: number;    
  updatedAt: number;
}
