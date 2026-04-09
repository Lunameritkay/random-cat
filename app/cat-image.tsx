"use client";

import { url } from "inspector";
import { fetchImage } from "./fetch-image";
import { useState } from "react";


type CatImageProps = {
    url: string;
};

export function CatImage({ url }: CatImageProps) {
    // 画像URLを状態として管理
    const [imageUrl, setImageUrl] = useState(url);

    // ボタンがクリックされたときに新しい画像を取得して表示する関数
    const refreshImage = async () => {
        setImageUrl("");
        const image = await fetchImage();
        setImageUrl(image.url);
    };
    return (
        <div>
            <button onClick={refreshImage}>他のニャンコも見せて</button>
            {imageUrl && <img src={imageUrl} />}
        </div>
    );
}