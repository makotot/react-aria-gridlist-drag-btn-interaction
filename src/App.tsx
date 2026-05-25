import {
  Button,
  GridList,
  GridListItem,
  Tooltip,
  TooltipTrigger,
  useDragAndDrop,
  useListData,
} from 'react-aria-components'
import './App.css'

const initialItems = [
  { id: 1, name: 'Item A' },
  { id: 2, name: 'Item B' },
  { id: 3, name: 'Item C' },
  { id: 4, name: 'Item D' },
]

export default function App() {
  const list = useListData({ initialItems })

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) =>
      [...keys].map((key) => ({
        'text/plain': list.getItem(key)?.name ?? '',
      })),
    onReorder(e) {
      if (e.target.dropPosition === 'before') {
        list.moveBefore(e.target.key, [...e.keys])
      } else if (e.target.dropPosition === 'after') {
        list.moveAfter(e.target.key, [...e.keys])
      }
    },
  })

  return (
    <div className="container">
      <h1>GridList drag button + Tooltip reproduction</h1>
      <p className="description">
        Issue: <code>pointer-events: none</code> is applied to the drag button
        slot, so the Tooltip never appears on hover.
      </p>

      <GridList
        aria-label="Draggable list"
        selectionMode="multiple"
        items={list.items}
        dragAndDropHooks={dragAndDropHooks}
        className="grid-list"
      >
        {(item) => (
          <GridListItem textValue={item.name} className="grid-list-item">
            {({ allowsDragging }) => (
              <>
                {allowsDragging && (
                  <TooltipTrigger>
                    {/* drag button — pointer-events:none is forced on this slot */}
                    <Button slot="drag" className="drag-handle">
                      ⠿
                    </Button>
                    <Tooltip>Drag to reorder</Tooltip>
                  </TooltipTrigger>
                )}
                <span>{item.name}</span>
              </>
            )}
          </GridListItem>
        )}
      </GridList>

      <p className="note">
        Expected: hovering the ⠿ button shows the tooltip.<br />
        Actual: tooltip never appears because the button has{' '}
        <code>pointer-events: none</code>.
      </p>
    </div>
  )
}
