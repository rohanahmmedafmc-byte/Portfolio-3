
export interface StudyResource {
  title: string;
  url: string;
  source: string;
}

export interface NoteSection {
  heading: string;
  content: string[];
}

export interface StudyPlan {
  topic: string;
  explanation: string;
  handwrittenNotes: NoteSection[];
  resources: StudyResource[];
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
