import { FC } from "react"

type Props = {
    children: React.ReactNode,
}

const IngredintsLayout: FC<Props> = ({ children }) => {
    return (
        <section>{children}</section>
    )
}

export default IngredintsLayout