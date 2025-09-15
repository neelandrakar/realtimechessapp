import Image from 'next/image';
import styles from './page.module.css';
import { Chessboard } from './components/chessboard';

export default function Home() {
  return <Chessboard />;
}
