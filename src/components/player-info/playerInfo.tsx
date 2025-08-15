import type { ChessColors } from '../../types/types';

export type TPLayerInfoProps = {
  playerId: number;
  gameSide: ChessColors | null;
};

export const PlayerInfo = ({ playerId, gameSide }: TPLayerInfoProps) => {
  return (
    <div className='flex flex-row w-[100%] border-[1px] border-gray-500 justify-between p-2'>
      <h2>Id: {playerId}</h2>
      <div className='flex flex-row gap-1'>
        <h2>Side: </h2>
        {gameSide ? (
          <div
            className={
              (gameSide == 'Black' ? 'bg-black' : 'bg-white') + ' border-[1px] border-red-800 w-[64px] h-[64px]'
            }></div>
        ) : (
          <p className='w-[64px] h-[64px] bg-red-500 text-center'>?</p>
        )}
      </div>
    </div>
  );
};
