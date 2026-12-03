# Lumina Design System & Direction (v2 Principal Audit)

## Design Read
Reading this as: High-craft operational workspace and enterprise admin template (**Lumina**) for product, engineering, and operations teams, in a **True Carbon Obsidian / Warm Alabaster** machined-editorial style, dial **ENERGY 2 / RHYTHM 2 / MOTION 2**.

## Differentiation Anchor
Lumina pairs a **True Carbon neutral surface hierarchy** (`#0d0d0f` rail -> `#121215` chrome -> `#151518` canvas -> `#1b1b1f` machined cards with `1px` specular top bevel) with **high-contrast Alabaster primary CTAs**, **Phosphor duotone jewel icons**, **diagonal-hatched capacity tracks**, and **fluid `layoutId` segmented controls**.

## Color & Contrast System (WCAG AA Verified)
- **Dark Theme (True Carbon Default)**:
  - Rail `#0D0D0F` | Chrome `#121215` | Canvas `#151518` | Machined Card `#1B1B1F` | Hairline `#27272D`
  - Text Primary `#F4F4F6` (15.63:1) | Secondary `#A1A1AA` (6.70:1) | Muted `#8E8E98` (5.29:1)
  - Primary CTA: `#F4F4F6` fill with `#111113` text (17.17:1)
- **Light Theme (Warm Alabaster Parity)**:
  - Rail `#F1F1F4` | Chrome `#FFFFFF` | Canvas `#F7F7F9` | Machined Card `#FFFFFF` | Hairline `#E4E4E9`
  - Text Primary `#111115` | Secondary `#52525B` (7.73:1) | Muted `#686873` (5.50:1)
  - Primary CTA: `#18181B` fill with `#FAFAFA` text
- **Semantic Jewel Accents** (reserved for charts, duotone icons, and real status indicators): Cobalt `#3B82F6`, Emerald `#22C55E`, Amber `#F59E0B`, Rose `#EF4444`.

## Typography & Iconography
- **Display**: `Plus Jakarta Sans` (`-0.022em` tracking)
- **UI Body**: `Geist` (`-0.011em` tracking, `tabular-nums` for metrics)
- **Mono**: `Geist Mono` (shortcuts, request IDs, task codes)
- **Icons**: `@phosphor-icons/react` (`duotone` for module/metric anchors, `regular`/`bold` for controls)

## Interactive & Motion Stack
- **`motion/react`** (`<MotionConfig reducedMotion="user">`): Spring `layoutId` segmented pills, route transitions, slide-over sheets, and accordion treeviews.
- **`recharts`**: Smooth `monotone` Area, Composed Bar/Line, Radar, and padded Donut charts with custom floating obsidian/alabaster tooltips.
- **`@tanstack/react-table`**: Multi-sort, faceted filtering, column visibility, and row-selection bulk action bar.
- **`@dnd-kit/core` + `@dnd-kit/sortable`**: Pointer + keyboard Kanban drag-and-drop with `DragOverlay`.
- **`sonner`**: Stacked physics toast notifications.
