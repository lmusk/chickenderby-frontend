import React from 'react';
import { useDrop } from 'react-dnd';
import { useDispatch } from 'react-redux';
import { useThemeContext } from 'src/contexts/theme';
import { ThemeColorScheme, ThemeType } from 'src/models';
import { moveChickenToCoop } from 'src/store/coop/reducer';
import { breakText } from 'src/utils/utils';

function selectBackgroundColor(isActive: boolean, canDrop: boolean, themeColors: ThemeColorScheme, theme: ThemeType) {
  if (isActive) {
    return theme === 'dark' ? themeColors.modal : '#3e83ff99';
  } if (canDrop) {
    return theme === 'dark' ? themeColors.subTable : themeColors.table;
  }
  return themeColors.table;
}

interface CoopBoxProps {
  coop: number;
  name: string;
  count: number;
  selected: boolean;
  onClick: () => void;
}

export function CoopBox({
  coop, name, count, onClick, selected,
}: CoopBoxProps) {
  const dispatch = useDispatch();
  const { themeColors, theme } = useThemeContext();
  const [{ canDrop, isOver }, drop] = useDrop(
    () => ({
      accept: selected ? 'chicken-disabled' : 'chicken',
      drop: (item: any) => {
        dispatch(moveChickenToCoop({
          chicken: item,
          fromId: item.coopId,
          to: coop,
        }));
      },
      collect: (monitor: any) => ({
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop(),
      }),
    }),
    [coop, dispatch, selected],
  );

  const isActive = canDrop && isOver;
  const backgroundColor = selectBackgroundColor(isActive, canDrop, themeColors, theme);
  const borderWidth = isActive || canDrop ? 2 : 0;

  return (
    <div className={`coop-box${selected ? ' selected' : ''}`} ref={drop} style={{ backgroundColor, borderWidth }} onClick={onClick}>

      <p
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: breakText(name || '-'),
        }}
      />
      <p>
        (
        {count}
        )
      </p>
    </div>
  );
}
