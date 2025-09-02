import fs from 'fs/promises';


export const read_file = async (filename) => {
    try {
        const data = await fs.readFile(filename, 'utf8');
        return { status: 'success', data };
    } catch (err) {
        return { status: 'fail', data: null };
    }    
}


export const write_file = async (filename, data) => {
    try {
      await fs.writeFile(filename, data, 'utf8');
      return { status: 'success' };
    } catch (err) {
      return { status: 'fail' };
    }
  };