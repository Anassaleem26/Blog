import React, { useCallback, useMemo, useRef, useState } from 'react'
import { Controller } from 'react-hook-form';
import JoditEditor from 'jodit-react';

function RTE({ name, lable, control, defaultValue = "" }) {

    const editor = useRef(null);
    const [content, setContent] = useState("");

    const config = useMemo(() => ({
        readonly: false,
        placeholder: "Start typing...",
        height: 400
    }), [])

    const handleBlur = useCallback((newContent) => (
        setContent(newContent)
    ), [])


    return (
        <div className='w-full'>
            {lable && <label className='inline-block mb-1 pl-1 text-xl' >{lable}</label>}

            <Controller

                name={name || "content"}
                control={control}
                render={({ field: { onChange } }) => (

                    <JoditEditor
                        ref={editor}
                        onBlur={handleBlur}
                        onChange={onChange}
                        value={content}
                        config={config}
                        defaultValue={defaultValue}
                        className='text-black'

                    />
                )}

            />
        </div>
    )
}

export default RTE




