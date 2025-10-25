import {vi} from 'vitest'
const roleModelMock = {
    findOne : vi.fn(),
    create : vi.fn(),
    find : vi.fn(),
}
export default roleModelMock