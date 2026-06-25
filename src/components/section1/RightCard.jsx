import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    
    return (
        <div className='h-full shrink-0 overflow-hidden relative w-80 rounded-4xl transition-all duration-300 hover:scale-105 hover:shadow-2xl'>
            <img className='h-full w-full object-cover' src={props.img} alt="" />

            <div className='absolute inset-0 bg-linear-to-t from-black/70 to-transparent'></div>

            <RightCardContent
            color={props.color}
            id={props.id}
            tag={props.tag}
            description={props.description}
            />
        </div>
    )
}

export default RightCard