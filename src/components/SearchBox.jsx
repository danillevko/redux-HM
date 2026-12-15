import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '../redux/contactSlice';
import { selectFilter } from '../redux/selector';

export default function SearchBox() {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);

  return (
    <label>
      Find contacts by name
      <input
        type="text"
        value={filter}
        onChange={event => dispatch(changeFilter(event.target.value))}
      />
    </label>
  );
}
SearchBox.propTypes = {};