import React, { useState } from 'react'
import type { DayActivity } from '../data/stats'
import { buildContributionGrid } from '../data/stats'

const DAY_LABELS = ['日', '一', '二', '三', '四', '五', '六']

function getLevel(count: number): 0 | 1 | 2 | 3 {
  if (count <= 0) return 0
  if (count === 1) return 1
  if (count <= 3) return 2
  return 3
}

export default function ContributionGrid({ activities }: { activities: DayActivity[] }) {
  const [tooltip, setTooltip] = useState<{ date: string; count: number; x: number; y: number } | null>(null)
  const grid = buildContributionGrid(activities)

  if (grid.length === 0) return null

  const cols = grid[0].length
  const cellSize = Math.min(14, Math.max(8, Math.floor((280 - 24) / cols) - 2))
  const gap = 2

  return (
    <div className="contribution-wrap">
      <div
        className="contribution-grid"
        style={{
          gridTemplateColumns: `18px repeat(${cols}, ${cellSize}px)`,
          gridTemplateRows: `repeat(7, ${cellSize}px)`,
          gap
        }}
      >
        {grid.map((row, ri) => (
          <React.Fragment key={ri}>
            <div className="contribution-row-label">
              {DAY_LABELS[ri]}
            </div>
            {row.map((cell, ci) => {
              const level = cell ? getLevel(cell.count) : 0
              return (
                <div
                  key={`${ri}-${ci}`}
                  className={`contribution-cell level-${level}`}
                  onMouseEnter={(e) => {
                    if (cell) {
                      const rect = e.currentTarget.getBoundingClientRect()
                      setTooltip({
                        date: cell.date,
                        count: cell.count,
                        x: rect.left + rect.width / 2,
                        y: rect.top
                      })
                    }
                  }}
                  onMouseLeave={() => setTooltip(null)}
                  title={cell ? `${cell.date} 做了 ${cell.count} 道菜` : ''}
                />
              )
            })}
          </React.Fragment>
        ))}
      </div>
      {tooltip && (
        <div
          className="contribution-tooltip"
          style={{
            left: tooltip.x,
            top: tooltip.y - 8
          }}
        >
          {tooltip.date} · 做了 {tooltip.count} 道菜
        </div>
      )}
      <div className="contribution-legend">
        <span>少</span>
        <span className="contribution-cell level-0" />
        <span className="contribution-cell level-1" />
        <span className="contribution-cell level-2" />
        <span className="contribution-cell level-3" />
        <span>多</span>
      </div>
    </div>
  )
}
