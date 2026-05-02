import PropTypes from 'prop-types'

const Etude = ({ etude, formation, annee }) => {
  return (
    <div className="p-2 flex flex-row gap-2 items-center w-full">
      <div className="h-10 w-10 bg-gray-300"></div>
      <div className="w-full">
        <div className="font-bold text-lg">{etude}</div>
        <div className="flex flex-row justify-between">
          <div>{formation}</div>
          <div>{annee}</div>
        </div>
      </div>
    </div>
  )
}

Etude.propTypes = {
  etude: PropTypes.string.isRequired,
  formation: PropTypes.string.isRequired,
  annee: PropTypes.string.isRequired,
}

export default Etude