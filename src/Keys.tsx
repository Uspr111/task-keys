import { KeyboardEvent, useState } from 'react';
import type { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const direction = props.sorting === 'ASC' ? 1 : -1;
    const items = [...props.initialData].sort(
        (first, second) => direction * (first.id - second.id),
    );

    return (
        <ul>
            {items.map((item) => (
                <ListItem key={item.id} initialName={item.name} />
            ))}
        </ul>
    );
}

function ListItem(props: { initialName: string }) {
    const [name, setName] = useState(props.initialName);
    const [draft, setDraft] = useState<string | null>(null);

    function finishEditing(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Enter') {
            setName(event.currentTarget.value);
            setDraft(null);
        } else if (event.key === 'Escape') {
            setDraft(null);
        }
    }

    return (
        <li>
            {draft === null ? (
                <button type="button" onClick={() => setDraft(name)}>
                    {name}
                </button>
            ) : (
                <input
                    autoFocus
                    value={draft}
                    onChange={(event) => setDraft(event.currentTarget.value)}
                    onKeyDown={finishEditing}
                />
            )}
        </li>
    );
}
