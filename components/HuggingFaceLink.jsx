import { profile } from '../data/profile';

export default function HuggingFaceLink({ children = 'Hugging Face' }) {
  return (
    <a className="hugging-face-link text-link" href={profile.huggingFace}>
      <span aria-hidden="true">🤗</span>
      {children}
    </a>
  );
}
